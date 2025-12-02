import { createContext } from "react";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {

    const currency = '$'

    const calculateAge = (dob) => {
        const today = new Date();
        const birtDate = new Date(dob)

        let age = today.getFullYear() - birtDate.getFullYear()
        return age
    }

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    const slotDateFormat = (slotDate) => {
        if (!slotDate) return "";
        const dateArray = slotDate.split('_');
        if (dateArray.length < 3) return slotDate;
        const day = dateArray[0];
        const month = months[Number(dateArray[1]) - 1] || "";
        const year = dateArray[2];
        return `${day} ${month} ${year}`;
    };
    const value = {
        calculateAge,
        slotDateFormat,
        currency
    }

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    )
}

export default AppContextProvider