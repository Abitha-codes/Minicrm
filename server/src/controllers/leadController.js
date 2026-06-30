import Lead from "../models/Lead.js";

export const getLeads = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const skip = (page - 1) * limit;
    const query = { user: req.user._id, isDeleted: false };

    if (req.query.search) query.name = { $regex: req.query.search, $options: "i" };
    if (req.query.status) query.status = req.query.status;

    const [leads, total] = await Promise.all([
      Lead.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Lead.countDocuments(query)
    ]);

    res.json({ leads, page, totalPages: Math.ceil(total / limit) || 1, total });
  } catch (error) {
    next(error);
  }
};

export const createLead = async (req, res, next) => {
  try {
    const { name, email, phone, company, status, notes } = req.body;
    if (!name || !email || !phone) {
      res.status(400);
      throw new Error("Name, email, and phone are required");
    }
    const lead = await Lead.create({ user: req.user._id, name, email, phone, company, status, notes });
    res.status(201).json(lead);
  } catch (error) {
    next(error);
  }
};

export const updateLead = async (req, res, next) => {
  try {
    const lead = await Lead.findOne({ _id: req.params.id, user: req.user._id, isDeleted: false });
    if (!lead) {
      res.status(404);
      throw new Error("Lead not found");
    }
    ["name", "email", "phone", "company", "status", "notes"].forEach((field) => {
      if (req.body[field] !== undefined) lead[field] = req.body[field];
    });
    res.json(await lead.save());
  } catch (error) {
    next(error);
  }
};

export const deleteLead = async (req, res, next) => {
  try {
    const lead = await Lead.findOne({ _id: req.params.id, user: req.user._id, isDeleted: false });
    if (!lead) {
      res.status(404);
      throw new Error("Lead not found");
    }
    lead.isDeleted = true;
    await lead.save();
    res.json({ message: "Lead deleted successfully" });
  } catch (error) {
    next(error);
  }
};
