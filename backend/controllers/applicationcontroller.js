import Application from "../models/applicationModel.js";
import Job from "../models/jobModel.js";



// ✅ Apply to job
export const applyToJob = async (req, res) => {
  try {
    const { id } = req.user;
    const { jobId } = req.body; // route param la irukkuthu

    // check already applied
    const alreadyApplied = await Application.findOne({
      job: jobId,
      applicant: id,
    });

    if (alreadyApplied) {
      return res.json({
        success: false,
        message: "You have already applied to this job",
      });
    }

    const job = await Job.findById(jobId);
    if (!job) {
      return res.json({
        success: false,
        message: "Job not found",
      });
    }

    const application = await Application.create({
      job: jobId,
      applicant: id,
      employer: job.createdBy,
      
    });

    return res.json({
      success: true,
      message: "Application submitted successfully",
      application,
    });
  } catch (error) {
    return res.json({ message: "Internal server error", success: false });
  }
};

// ✅ Student side
// ✅ Student side
export const getStudentApplication = async (req, res) => {
  try {
    const { id } = req.user;

    const applications = await Application.find({ applicant: id })
      .populate({
        path: "job",
        populate: { path: "company" }, // if your Job schema has company reference
      })
      .populate("employer"); // spelling fix

    return res.json({ success: true, applications });
  } catch (error) {
    console.error("Get Student Applications Error:", error);
    return res.status(500).json({ message: "Internal server error", success: false });
  }
};

// ✅ Employer side
export const getEmployerJobApplicants = async (req, res) => {
  try {
    const { id } = req.user;
    

    const applications = await Application.find({
      employer: id,
   
    })
      .populate("job")
      .populate("applicant");

    return res.json({ success: true, applications });
  } catch (error) {
    return res.json({ message: "Internal server error", success: false });
  }
};

// ✅ Admin side
export const getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate("job")
      .populate("applicant")
      .populate("employer");

    return res.json({ success: true, applications });
  } catch (error) {
    return res.json({ message: "Internal server error", success: false });
  }
};

// ✅ Update status
export const updateApplicationStatus = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { status } = req.body;

    const application = await Application.findById(applicationId);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    application.status = status;
    await application.save();

    res.status(200).json({
      success: true,
      message: "Application status updated",
      application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update status",
      error,
    });
  }
};
