import React from "react";
import HeroPage from "./section/HeroPage";
import AboutTheMun from "./section/AboutTheMun";
import CommitteAgenda from "./section/CommitteAgenda";
import Sponsors from "./section/Sponsors";

function MainPage() {
    return (
        <>
            <HeroPage />
            <AboutTheMun />
            <CommitteAgenda />
            {/* <Sponsors />  */}
        </>
    );
}

export default MainPage;
