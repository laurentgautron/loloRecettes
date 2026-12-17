import { expect, test } from "vitest";
import { useMealPlanStore } from "./useMealPlanStore";

test("addRecipe ajoute une recette au planning", () => {
    useMealPlanStore.getState().addRecipe({
        id: "52772",
        name: "Teriyaki Chicken Casserole",
        date: "2026-11-25",
    });

    expect(useMealPlanStore.getState().recipes).toEqual([
        {
            id: "52772",
            name: "Teriyaki Chicken Casserole",
            date: "2026-11-25",
        },
    ]);
});

test("removeRecipe retire la recette par son id", () => {
    const { addRecipe, removeRecipe } = useMealPlanStore.getState();

    addRecipe({ id: "1", name: "Recette A", date: "2026-11-25" });
    addRecipe({ id: "2", name: "Recette B", date: "2026-11-26" });

    removeRecipe("1");

    expect(useMealPlanStore.getState().recipes).toEqual([
        { id: "2", name: "Recette B", date: "2026-11-26" },
    ]);
});
