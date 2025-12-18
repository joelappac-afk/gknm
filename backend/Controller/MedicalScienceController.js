import Medical from "../Models/MedicalscienceModel.js";

/* CREATE */
export const createMedical = async (req, res) => {
  try {
    const medical = new Medical({
      title: req.body.title,
      description: req.body.description,
      footer: req.body.footer,

      iconImage: req.files.iconImage[0].path,
      bannerImage: req.files.bannerImage[0].path,

      sidebar: req.body.sidebar,
      maintitle: req.body.maintitle,
      subtitle: req.body.subtitle,
      Description: req.body.Description,
    });

    await medical.save();

    res.status(201).json({
      success: true,
      message: "Medical created successfully",
      data: medical,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* READ ALL */
export const getAllMedical = async (req, res) => {
  try {
    const medical = await Medical.find()
      .populate("sidebar")
      .populate("maintitle")
      .populate("subtitle")
      .populate("Description");

    res.json({ success: true, data: medical });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* READ SINGLE */
export const getMedicalById = async (req, res) => {
  try {
    const medical = await Medical.findById(req.params.id)
      .populate("sidebar maintitle subtitle Description");

    if (!medical)
      return res.status(404).json({ message: "Not found" });

    res.json({ success: true, data: medical });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* UPDATE */
export const updateMedical = async (req, res) => {
  try {
    const updateData = {
      ...req.body,
    };

    if (req.files?.iconImage) {
      updateData.iconImage = req.files.iconImage[0].path;
    }

    if (req.files?.bannerImage) {
      updateData.bannerImage = req.files.bannerImage[0].path;
    }

    const medical = await Medical.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json({
      success: true,
      message: "Medical updated",
      data: medical,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* DELETE */
export const deleteMedical = async (req, res) => {
  try {
    await Medical.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Medical deleted",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
