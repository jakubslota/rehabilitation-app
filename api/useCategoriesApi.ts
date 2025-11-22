import { collection, doc, getDocs, query, updateDoc, where } from "firebase/firestore";
import { CategoryType, ExerciseType, FinishedCategory, ProfileType } from "../types";
import { DB } from "./api";

const useCategoriesApi = () => {
    async function getCategories(onSuccess: (data: CategoryType[]) => void): Promise<void> {
        const categoriesRef = collection(DB, 'category');
        const categories: CategoryType[] = [];
        const response = await getDocs(categoriesRef);

        const dataLength: number = response.docs.length;
        let index = 0;
        response.forEach(async (entry) => {
            const categoryData: CategoryType = entry.data() as CategoryType;
            const exercises: ExerciseType[] = [];

            const exercisesRef = collection(DB, `category/${entry.id}/exercises`)
            const exercisesResponse = await getDocs(exercisesRef);

            exercisesResponse.forEach((exerciseEntry) => {
                exercises.push(exerciseEntry.data() as ExerciseType);
            })

            categories.push({ ...categoryData, exercises });
            index += 1;

            if (index === dataLength) {
                onSuccess(categories);
            }
        })
    }

    function putFavorite(profile: ProfileType, category: CategoryType, onSuccess: () => void): void {
        const profileRefs = collection(DB, 'profiles');
        const q = query(profileRefs, where('email', '==', profile.email));

        getDocs(q).then((response) => {
            response.forEach(entry => {
                const profileRef = doc(DB, 'profiles', entry.id);

                const profileData = entry.data() as ProfileType;
                let favorites = profileData.favorites ?? [];

                if (favorites.includes(category.id)) {
                    favorites = favorites.filter(f => f !== category.id);
                }
                else {
                    favorites.push(category.id);
                }

                updateDoc(profileRef, {
                    favorites,
                }).then(() => {
                    onSuccess();
                });
            })
        });
    }

    function putAsCompleted(profile: ProfileType, category: CategoryType, onSuccess: () => void): void {
        const profileRefs = collection(DB, 'profiles');
        const q = query(profileRefs, where('email', '==', profile.email));

        getDocs(q).then((response) => {
            response.forEach(entry => {
                const profileRef = doc(DB, 'profiles', entry.id);
                const profileData = entry.data() as ProfileType;

                let finished: FinishedCategory[] = profileData.finished ?? [];

                finished.push({
                    categoryId: category.id,
                    date: new Date(),
                });

                updateDoc(profileRef, {
                    finished,
                }).then(() => {
                    onSuccess();
                })
            });
        })
    }

    return {
        getCategories,
        putFavorite,
        putAsCompleted,
    };
}

export default useCategoriesApi;