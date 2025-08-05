
import express from 'express';
import { addIntern, getInterns } from '../controllers/internController.js';

const router = express.Router();

router.get('/', getInterns);  
router.post('/details', addIntern); 

export default router;
