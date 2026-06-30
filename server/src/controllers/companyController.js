import Company from "../models/Company.js";

export const getCompanies = async (req, res, next) => {
  try {
    const companies = await Company.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.json(companies);
  } catch (error) {
    next(error);
  }
};

export const createCompany = async (req, res, next) => {
  try {
    const { name, industry, location, phone, website } = req.body;

    if (!name) {
      res.status(400);
      throw new Error("Company name is required");
    }

    const company = await Company.create({
      user: req.user._id,
      name,
      industry,
      location,
      phone,
      website,
    });

    res.status(201).json(company);
  } catch (error) {
    next(error);
  }
};

export const updateCompany = async (req, res, next) => {
  try {
    const company = await Company.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!company) {
      res.status(404);
      throw new Error("Company not found");
    }

    Object.assign(company, req.body);

    res.json(await company.save());
  } catch (error) {
    next(error);
  }
};

export const deleteCompany = async (req, res, next) => {
  try {
    const company = await Company.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!company) {
      res.status(404);
      throw new Error("Company not found");
    }

    await company.deleteOne();

    res.json({ message: "Company deleted" });
  } catch (error) {
    next(error);
  }
};