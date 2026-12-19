module.exports = (bot) => {
    bot.on("error", (err) => {
        console.error("❌ Discord client error :", err);
    });

    process.on("unhandledRejection", (reason, promise) => {
        console.error("⚠️ Unhandled rejected promise :", reason);
    });

    process.on("uncaughtException", (err, origin) => {
        console.error(`💥 Uncaught exception (${origin}) : `, err);
    });

    process.on("warning", (warn) => {
        console.warn("⚠️ Warning Node :", warn);
    });
}