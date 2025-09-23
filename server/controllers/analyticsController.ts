import { Request, Response } from 'express';
import Visitor from '../models/Visitor';

// Track visitor
export const trackVisitor = async (req: Request, res: Response): Promise<void> => {
  try {
    const { page, referrer, userAgent, sessionId, duration } = req.body;
    const ip = req.ip || req.connection.remoteAddress || 'unknown';

    // Parse user agent for device info (simplified)
    const parseUserAgent = (ua: string) => {
      const device = /Mobile|Android|iPhone|iPad/.test(ua) ? 'mobile' : 'desktop';
      const browser = ua.includes('Chrome') ? 'Chrome' : 
                    ua.includes('Firefox') ? 'Firefox' : 
                    ua.includes('Safari') ? 'Safari' : 'Other';
      const os = ua.includes('Windows') ? 'Windows' : 
                ua.includes('Mac') ? 'macOS' : 
                ua.includes('Linux') ? 'Linux' : 'Other';
      return { device, browser, os };
    };

    const { device, browser, os } = parseUserAgent(userAgent);

    const visitor = new Visitor({
      ip,
      userAgent,
      referrer,
      device,
      browser,
      os,
      page,
      sessionId,
      duration
    });

    await visitor.save();

    res.status(201).json({
      success: true,
      message: 'Visitor tracked successfully'
    });
  } catch (error) {
    console.error('Visitor tracking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to track visitor'
    });
  }
};

// Get analytics data
export const getAnalytics = async (req: Request, res: Response): Promise<void> => {
  try {
    const { period = '30d' } = req.query;
    
    // Calculate date range
    const now = new Date();
    const startDate = new Date();
    
    switch (period) {
      case '7d':
        startDate.setDate(now.getDate() - 7);
        break;
      case '30d':
        startDate.setDate(now.getDate() - 30);
        break;
      case '90d':
        startDate.setDate(now.getDate() - 90);
        break;
      default:
        startDate.setDate(now.getDate() - 30);
    }

    // Get basic statistics
    const [totalVisitors, uniqueVisitors, pageViews, topPages, topCountries, deviceStats, browserStats] = await Promise.all([
      // Total visitors
      Visitor.countDocuments({ visitedAt: { $gte: startDate } }),
      
      // Unique visitors (by IP)
      Visitor.distinct('ip', { visitedAt: { $gte: startDate } }).then(ips => ips.length),
      
      // Page views by page
      Visitor.aggregate([
        { $match: { visitedAt: { $gte: startDate } } },
        { $group: { _id: '$page', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ]),
      
      // Top pages
      Visitor.aggregate([
        { $match: { visitedAt: { $gte: startDate } } },
        { $group: { _id: '$page', views: { $sum: 1 }, uniqueVisitors: { $addToSet: '$ip' } } },
        { $project: { page: '$_id', views: 1, uniqueVisitors: { $size: '$uniqueVisitors' } } },
        { $sort: { views: -1 } },
        { $limit: 10 }
      ]),
      
      // Top countries
      Visitor.aggregate([
        { $match: { visitedAt: { $gte: startDate }, country: { $exists: true, $ne: null } } },
        { $group: { _id: '$country', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 }
      ]),
      
      // Device statistics
      Visitor.aggregate([
        { $match: { visitedAt: { $gte: startDate } } },
        { $group: { _id: '$device', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ]),
      
      // Browser statistics
      Visitor.aggregate([
        { $match: { visitedAt: { $gte: startDate } } },
        { $group: { _id: '$browser', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ])
    ]);

    // Get daily visitor trends
    const dailyTrends = await Visitor.aggregate([
      { $match: { visitedAt: { $gte: startDate } } },
      {
        $group: {
          _id: {
            year: { $year: '$visitedAt' },
            month: { $month: '$visitedAt' },
            day: { $dayOfMonth: '$visitedAt' }
          },
          visitors: { $sum: 1 },
          uniqueVisitors: { $addToSet: '$ip' }
        }
      },
      {
        $project: {
          date: {
            $dateFromParts: {
              year: '$_id.year',
              month: '$_id.month',
              day: '$_id.day'
            }
          },
          visitors: 1,
          uniqueVisitors: { $size: '$uniqueVisitors' }
        }
      },
      { $sort: { date: 1 } }
    ]);

    res.json({
      success: true,
      data: {
        overview: {
          totalVisitors,
          uniqueVisitors,
          pageViews: pageViews.reduce((sum, page) => sum + page.count, 0),
          averageSessionDuration: '2:34' // Placeholder - calculate from actual data
        },
        trends: {
          daily: dailyTrends
        },
        pages: topPages,
        demographics: {
          countries: topCountries,
          devices: deviceStats,
          browsers: browserStats
        },
        period
      }
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get analytics data'
    });
  }
};

// Get real-time visitors (active in last 5 minutes)
export const getRealTimeVisitors = async (req: Request, res: Response): Promise<void> => {
  try {
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    
    const activeVisitors = await Visitor.aggregate([
      { $match: { visitedAt: { $gte: fiveMinutesAgo } } },
      { $group: { _id: '$sessionId', lastSeen: { $max: '$visitedAt' }, currentPage: { $last: '$page' } } },
      { $project: { sessionId: '$_id', lastSeen: 1, currentPage: 1 } },
      { $sort: { lastSeen: -1 } }
    ]);

    res.json({
      success: true,
      data: {
        count: activeVisitors.length,
        visitors: activeVisitors
      }
    });
  } catch (error) {
    console.error('Real-time visitors error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get real-time visitors'
    });
  }
};