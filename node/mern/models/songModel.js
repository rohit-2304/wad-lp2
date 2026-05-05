const { getdb } = require("../db");

function createCollection() {
    return getdb().collection("song_details");
}

exports.insertSongs = async () => {
    return createCollection().insertMany([
        { Songname: "Song1", Film: "Film1", Music_director: "A", singer: "X" },
        { Songname: "Song2", Film: "Film2", Music_director: "B", singer: "Y" },
        { Songname: "Song3", Film: "Film3", Music_director: "A", singer: "Z" },
        { Songname: "Song4", Film: "Film4", Music_director: "C", singer: "X" },
        { Songname: "Song5", Film: "Film5", Music_director: "B", singer: "Y" }
    ]);
};

exports.getAllSongs = async () => {
    return createCollection().find().toArray();
};

exports.countAll = async () => {
    return createCollection().countDocuments();
};

exports.getSongByDirector = async (director) => {
    return createCollection().find({Music_director : director}).toArray();
}

exports.getSongByDirectorAndSinger = async (director, singer_name) => {
    return createCollection().find({Music_director : director, singer : singer_name}).toArray();
}

exports.deleteSong = async (name) => {
    return createCollection().deleteOne({Songname : name});
};

exports.addSong = async (song) => {
    return createCollection().insertOne(song);
};
 exports.updateSong = async (song) => {
    return createCollection().updateOne(
        {Songname : song},
        { $set : {Actor : "Actor1", Actress : "Actress1"}}
    );
 };