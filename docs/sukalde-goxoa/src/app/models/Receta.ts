export class Receta {

    constructor(
        public id: number,
        public name: string,
        public image: string,
        public prepTimeMinutes: number,
        public cookTimeMinutes: number,
        public servings: number,
        public difficulty: string,
        public cuisine: string,
        public caloriesPerServing: number,
        public ingredients: string[],
        public instructions: string[],
        public mealType: string[],
        public rating: number
    ){}
}