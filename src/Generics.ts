// Generics allow us to create reusable and flexible functions, classes, and interfaces that work with different data types while maintaining type safety.
interface box<t>{
    content:t
}

const numberBox:box<number> = {content:10};
const stringBox:box<string> = {content:"mayank"};