import { LoginFormType } from "./login-form.type"
import { ProfileType } from "./profile.type"

export type ProfileContextType = {
    profile: ProfileType,
    loadProfile: (email: string, onSuccess?: (profile: ProfileType) => void) => void,
    isAuthenticated: boolean,
    authenticate: (formData: LoginFormType) => void,
    logout: () => void;
}