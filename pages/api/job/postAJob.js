import ConnectDB from '@/DB/connectDB';
import validateToken from '@/middleware/tokenValidation';
import Job from '@/models/Job';
import Joi from 'joi';

const schema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    email: Joi.string().email().required(),
    company: Joi.string().required(),
    job_category: Joi.string().required(),
    job_type: Joi.string().required(),
    job_experience: Joi.string().required(),
    job_vacancy: Joi.number().required(),
    job_deadline: Joi.date().required(),
    salary: Joi.number().required(),
});

export default async function handler(req, res) {
    await ConnectDB();

    if (req.method !== 'POST') {
        return res.status(400).json({ success: false, message: 'Invalid Request' });
    }

    await validateToken(req, res, async () => {
        try {
            const {
                title,
                description,
                salary,
                company,
                email,
                job_category,
                job_type,
                job_experience,
                job_vacancy,
                job_deadline
            } = req.body;

            // Validate request body
            const { error } = schema.validate({
                title,
                description,
                salary,
                company,
                email,
                job_category,
                job_type,
                job_experience,
                job_vacancy,
                job_deadline
            });

            if (error) {
                return res.status(400).json({
                    success: false,
                    message: error.details[0].message.replace(/['"]+/g, '')
                });
            }

            // ✅ user id comes from token (middleware)
            const userId = req.user.id;

            await Job.create({
                user: userId,
                title,
                description,
                salary,
                company,
                email,
                job_category,
                job_type,
                job_experience,
                job_vacancy,
                job_deadline
            });

            return res.status(200).json({
                success: true,
                message: "Job Posted Successfully!"
            });

        } catch (error) {
            console.log('Error in posting job => ', error);
            return res.status(500).json({
                success: false,
                message: "Something went wrong. Please try again."
            });
        }
    });
}
