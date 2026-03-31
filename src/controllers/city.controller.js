import City from "../models/city.model.js";
const insertCity = async (req, res) => {
    const { cityName } = req.body;
    try {
        const cityInserted = await City.insertOne({ city_name: cityName });
        if (cityInserted) res.status(201)
            .json({ message: "city inserted" });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400)
                .json({
                    alert: `${cityName} already exists, you can't register it twice!`
                });
        }
        return res.status(400)
            .json({
                message: error.message,
                stackTrace: error.stack
            });
    }
}

const insertBulkCities = async (req, res) => {
    let { cityString } = req.body;
    try {
        let cities = cityString.split(",");
        let citiesInserted;
        console.log("length of cities array is\n", `${cities.length}`);
        for (const city of cities) {
            citiesInserted = await City.insertMany(cities.map(city => ({ city_name: city })), { ordered: false });
        }
        if (citiesInserted) {
            res.status(200).json({ message: "success" });
        }


    } catch (error) {

        return res.status(400)
            .json({
                message: error.message,
                stackTrace: error.stack
            });
    }
}

const fetchCities = async (req, res) => {
    try {
        const cities = await City.find();
        if (cities.length > 0) {
            return res.status(200)
                .json({
                    message: "cities fetched successfully!",
                    cities: cities
                });
        }
    } catch (error) {
        return res.status(400)
            .json({
                message: error.message,
                stackTrace: error.stack
            });
    }
}

const deleteCity = async (req, res) => {
    try {
        const { cityId } = req.params;
        const cityDeleted = await City.deleteOne({ _id: cityId });
        if (cityDeleted) {
            return res.status(200).json({ message: "city deleted!" });
        }
    } catch (error) {
        return res.status(400)
            .json({
                message: error.message,
                stackTrace: error.stack
            });
    }
}

export {
    insertCity,
    insertBulkCities,
    fetchCities,
    deleteCity
}