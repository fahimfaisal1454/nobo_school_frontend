import Banner from "../../Components/Banner/Banner";
import Contact from "../../Components/Contact/Contact";
import Gallery from "../../Components/Gallery/Gallery";
import Message from "../../Components/Principal_message/Message";
import Teachers from "../../Components/Teachers/Teachers";
import WhyUs from "../../Components/WhyUs/WhyUs";
import About from "../About/About";
import CommitteeMembers from "../../Components/CommitteeSection/CommitteeSection";
import Staff from "../Staff/Staff";

//import Education from "../Components/Education/Education";
//import Skills from "../Components/Skills/Skills";
//import Contact from "../Contact/Contact";
//import Projects from "../Projects/Projects";

const Home = () => {
  return (
    <div>
      <div>
        <Banner></Banner>

        <Message></Message>
        <Teachers></Teachers>

        <WhyUs></WhyUs>
        <Gallery></Gallery>
        {/* <Contact></Contact> */}
      </div>

      <div>
        <About />
      </div>
      <div>
        <CommitteeMembers />
      </div>
      <div>
        <Staff />
      </div>

      <div>
        <Contact />
      </div>
    </div>
  );
};

export default Home;
