import HeaderLanding from "../components/landing/HeaderLanding"
import PrincipalContent from "../components/landing/PrincipalContent"
import QuickTour from "../components/landing/QuickTour"
import SubBanner from "../components/landing/SubBanner"
import TopBanner from "../components/landing/TopBanner"


const LandingPage = () => {
  return (
<>
    <TopBanner/>
    <SubBanner />
    <HeaderLanding />
    <PrincipalContent />
    <QuickTour />
</>
  )
}

export default LandingPage