import express from 'express';
import { sendContact, getMessages } from '../controllers/contactController.js';

const router = express.Router();

router.route('/').post(sendContact).get(getMessages);

export default router;
