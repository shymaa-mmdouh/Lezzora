import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../api/api";

export default function SidebarFilter() {
    const [recipes, setRecipes] = useState([]);
    const [skip, setskip] = useState(0);
    const LIMITED_SIZE = 10;
    const [totalPage, setTotalPage] = useState(0)



    useEffect(() => {
        async function filterRecipe() {
            try {
               

                const response = await api.get(url)
                setRecipes(response.data.recipes)
                setTotalPage(Math.ceil(response.data.total / LIMITED_SIZE))

            } catch (error) {
                console.log(error);
                toast.error("Something Went Wrong")

            }
        } filterRecipe()

    }, [skip, meal])
    return (
        
    )
}
