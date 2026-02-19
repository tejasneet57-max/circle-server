const io = require("socket.io")(process.env.PORT || 3000, {
    cors: { origin: "*" }
});

console.log("Server running");

let users = [];

io.on("connection", socket => {

    socket.on("join", username => {
        socket.username = username;
        users.push(username);

        io.emit("userList", users);
        io.emit("message", ">> " + username + " joined");
    });

    socket.on("chat", msg => {
        io.emit("message", socket.username + ": " + msg);
    });

    socket.on("disconnect", () => {
        if (socket.username) {
            users = users.filter(u => u !== socket.username);
            io.emit("userList", users);
            io.emit("message", ">> " + socket.username + " left");
        }
    });

});
