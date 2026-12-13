({
    name: "Solar Gift",
    rating: 3,

    onAllyModifyAtkPriority: 3,
    onAllyModifyAtk(atk, pokemon) {
        if (["sunnyday", "desolateland"].includes(pokemon.effectiveWeather())) {
            return this.chainModify(1.5);
        }
    },

    onAllyModifySpDPriority: 4,
    onAllyModifySpD(spd, pokemon) {
        if (["sunnyday", "desolateland"].includes(pokemon.effectiveWeather())) {
            return this.chainModify(1.5);
        }
    },

    flags: { breakable: 1 }
})