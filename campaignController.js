const Campaign = require("../models/Campaign");

// Create Campaign
exports.createCampaign = async (req, res) => {
    try {
        const campaign = await Campaign.create(req.body);
        res.status(201).json(campaign);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get All Campaigns
exports.getCampaigns = async (req, res) => {
    try {
        const campaigns = await Campaign.find();
        res.json(campaigns);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get Campaign By ID
exports.getCampaignById = async (req, res) => {
    try {
        const campaign = await Campaign.findById(req.params.id);

        if (!campaign) {
            return res.status(404).json({ message: "Campaign Not Found" });
        }

        res.json(campaign);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update Campaign
exports.updateCampaign = async (req, res) => {
    try {
        const campaign = await Campaign.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(campaign);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Delete Campaign
exports.deleteCampaign = async (req, res) => {
    try {
        await Campaign.findByIdAndDelete(req.params.id);

        res.json({
            message: "Campaign Deleted Successfully"
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};