import { useEffect, useState } from "react";
import { CategoryType, FinishedCategory } from "../types";
import useProfile from "./useProfile";
import useCategories from "./useCategories";

const useProgress = () => {
    const { profile } = useProfile();
    const { categories } = useCategories();
    const [selectedDay, setSelectedDay] = useState<Date>(new Date());
    const [startDay, setStartDay] = useState<Date>(new Date());
    const [exercisesCount, setExercisesCount] = useState(0);
    const [minutesCount, setMinutesCount] = useState(0);
    function isAtSelectedDay(providedDate: any): boolean {
        const date = new Date(providedDate['seconds'] * 1000);
        const day = date?.getDate();
        const month = date?.getMonth();
        const year = date?.getFullYear();

        const targetDay = selectedDay.getDate();
        const targetMonth = selectedDay.getMonth();
        const targetYear = selectedDay.getFullYear();

        return targetDay === day && targetMonth === month && targetYear === year;

    }
    function isInFinished(category: CategoryType): boolean {
        let isFinished = false;

        const finishedCategories: FinishedCategory[] = profile.finished ?? [];
        finishedCategories.forEach(c => {
            if (c.categoryId === category.id && isAtSelectedDay(c.date)) {
                isFinished = true;
            }
        })

        return isFinished;
    }
    function getFinishedCategories(): CategoryType[] {
        return categories.filter(c => isInFinished(c));
    }
    useEffect(() => {
        const finishedCategories: CategoryType[] = getFinishedCategories();

        let exercisesCount: number = 0;
        let workoutMinutes: number = 0;

        finishedCategories.forEach(category => {
            exercisesCount += category.exercises?.length ?? 0;
            workoutMinutes += category.exercises?.reduce((acc, c) => acc + c.duration, 0) ?? 0;
        });
        setExercisesCount(exercisesCount);
        setMinutesCount(workoutMinutes);
    }, [selectedDay, startDay, categories]);
    return {
        selectedDay,
        setSelectedDay,
        startDay,
        setStartDay,
        exercisesCount,
        minutesCount,
    };
}

export default useProgress;