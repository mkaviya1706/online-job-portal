import Job from "../models/jobModel.js";
import sgMail from "@sendgrid/mail";


export const postJob = async (req, res) => {
  try {
    const { id } = req.user;
    const {
      title,
      company,
      description,
      location,
      salary,
      type,
      requirements,
      benefits,
      jobLevel,
      education,
      experience,
      email // user email from form
    } = req.body;

    const job = await Job.create({
      title,
      company,
      description,
      location,
      salary,
      type,
      requirements,
      benefits,
      jobLevel,
      education,
      experience,
      createdBy: id,
    });

    // Attractive job post summary email
    if(email) {
      const msg = {
        to: email,
        from: "mkaviya1706@gmail.com",
        subject: `🚀 Your Job Has Been Posted: ${title}`,
        html: `
          <div style="font-family: Arial, sans-serif; background: #f4f8fb; padding: 30px; border-radius: 12px; max-width: 600px; margin: auto;">
            <h2 style="color: #2563eb;">🎉 Job Posted Successfully!</h2>
            <p style="font-size: 1.1em; color: #333;">Thank you for posting a new job on Jobpilot. Here is a summary of your job posting:</p>
            <div style="background: #fff; border-radius: 8px; box-shadow: 0 2px 8px #e0e7ef; padding: 20px; margin: 20px 0;">
              <h3 style="color: #1e293b; margin-bottom: 8px;">${title}</h3>
              <p><b>Company:</b> ${company}</p>
              <p><b>Description:</b> ${description}</p>
              <p><b>Location:</b> ${location}</p>
              <p><b>Salary:</b> ${salary}</p>
              <p><b>Type:</b> ${type}</p>
              <p><b>Requirements:</b> ${Array.isArray(requirements) ? requirements.join(", ") : requirements}</p>
              <p><b>Benefits:</b> ${Array.isArray(benefits) ? benefits.join(", ") : benefits}</p>
              <p><b>Job Level:</b> ${jobLevel}</p>
              <p><b>Education:</b> ${education}</p>
              <p><b>Experience:</b> ${experience}</p>
            </div>
            <img src="https://cdn.pixabay.com/photo/2017/01/31/13/14/people-2029367_1280.png" alt="Job Success" style="width: 100%; max-width: 320px; border-radius: 8px; margin: 0 auto; display: block;" />
            <p style="margin-top: 30px; color: #64748b; font-size: 1em;">If you need to edit or manage your job posting, please log in to your Jobpilot dashboard.</p>
            <p style="margin-top: 20px; color: #2563eb; font-weight: bold;">Thank you for using Jobpilot!<br/>The Jobpilot Team</p>
          </div>
        `,
      };
      try {
        await sgMail.send(msg);
      } catch (emailError) {
        console.error("SendGrid email error:", emailError);
      }
    }

    return res.json({message:"job posted successfully",success:true,job})
  } catch (error) {
    return res.json({ message: "internal server error", success: false });
  }
};


export const getEmployerJobs = async (req, res) => {
  try {
    const { id } = req.user;
    const jobs = await Job.find({ createdBy: id })
      .populate("company")
      .sort({ createdAt: -1 });
    return res.json({ success: true, jobs });
  } catch (error) {
    return res.json({ message: "internal server error", success: false });
  }
};

export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({}).populate("company").sort({ createdAt: -1 });
    return res.json({ success: true, jobs });
  } catch (error) {
    return res.json({ message: "internal server error", success: false });
  }
};

export const deleteJob = async (req, res) => {
  try {
    const { id } = req.user;
    const { jobId } = req.params;
    const job = await Job.findById(jobId);

    if (!job) {
      return res.json({ message: "job not found", success: false });
    }

    if (job.createdBy !== id) {
      return res.json({ message: "unauthorized", success: false });
    }

    await Job.findByIdAndDelete(jobId);

    return res.json({ message: "job deleted successfully", success: true });
  } catch (error) {
    return res.json({ message: "internal server error", success: false });
  }
};
