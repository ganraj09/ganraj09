const express = require("express")
const router = express.Router();
const User = require("./../models/User");


router.post("/register", async (req, res) => {
    try {
        const { name, email, phone, password, education, country, age } = req.body;
        const newUser = await User.create({ name, email, phone, password, education, country, age });
        res.json(newUser);

    }
    catch (error) {
        res.status(500).json({ error: "Error Creating User" });
    }
});


router.get("/user", async (req, res) => {

    try {
        const user = await User.find();
        res.json(user);

    } catch (error) {
        res.status(500).json({ error: "Error fetching user" });
    }
});

router.put("/user/:id", async (req, res) => {
    try {
        const updateUser = await User.findByIdAndUpdate(

            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updateUser);

    } catch (error) {
        res.status(500).json({ error: "Error Updtaing User" });
    }
});

router.delete("/user/:id", async (req, res) => {

    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: "user deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "error deleting user" });
    }


});

router.get("/userfilter", async (req, res) => {
    try {
        const user = await User.find({ age: 19 });
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: "Error fetching user" });
    }

});

router.get("/userfilter", async (req, res) => {
    try {
        const { age } = req.query;

        const filter = {};
        
        if (age) {
            filter.age = Number(age);
        }
        const user = await User.find(filter);
        res.json(user);
    }
    catch (error) {
        res.status(500).json({ error: "Error Featching user" });
    }
});


module.exports = router;