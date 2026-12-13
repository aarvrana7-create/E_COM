import { Navigate } from "react-router";

export default function RequireLogin({ user }:any){
    if (!user){
        return <Navigate to={'/login'} />
    }
}