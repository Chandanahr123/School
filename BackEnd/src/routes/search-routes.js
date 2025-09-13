import express from 'express';
import { searchSchools, getFilterOptions, getSchoolsForComparison } from '../controllers/search-controllers.js';

const router = express.Router();

// Search schools with filters
router.get('/search', searchSchools);

// Get filter options
router.get('/filters', getFilterOptions);

// Get schools for comparison
router.post('/compare', getSchoolsForComparison);

export default router;



