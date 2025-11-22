import { useContext, useEffect, useState } from "react";
import { CategoryType, ProfileType } from "../types";
import useCategoriesApi from '../api/useCategoriesApi';
import { AuthContext } from "../context/AuthContext";

const useCategories = () => {
    const authCtx = useContext(AuthContext);
    const profile = authCtx.profile;
    const { getCategories, putFavorite, putAsCompleted } = useCategoriesApi();

    const [categories, setCategories] = useState<CategoryType[]>([]);
    const [favorites, setFavorites] = useState<CategoryType[]>([]);

    function toggleFavorite(category: CategoryType): void {
        putFavorite(profile, category, () => {
            loadAll();
        });
    }

    function loadAll(): void {
        getCategories((categories: CategoryType[]) => {
            setCategories(categories);
            authCtx.loadProfile(authCtx.profile.email, (profile: ProfileType) => {
                setFavorites(getFavorites(profile, categories));
            });
        });
    }

    function getFavorites(currentProfile: ProfileType, all: CategoryType[]): CategoryType[] {
        return all.filter(c => currentProfile.favorites?.includes(c.id));
    }


    function setAsComplete(category: CategoryType): void {
        putAsCompleted(profile, category, () => {
            loadAll();
        });
    }

    useEffect(() => {
        loadAll();
    }, []);

    return {
        categories,
        favorites,
        toggleFavorite,
        setAsComplete,
    };
}

export default useCategories;