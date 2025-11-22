import { ExerciseType } from "./exercise.type";

export type CategoryType = {
    id: string,
    name: string,
    imageSrc: string,
    isFinished: boolean,
    isFavorite: boolean,

    exercises?: ExerciseType[],
}