import { horologyLocales } from './Pages/AppIntroduction/HorologyStudio/locales';
import { galaxyLocales } from './Pages/AppIntroduction/GalaxyGallery/locales';
import { volaLocales } from './Pages/AppIntroduction/Vola/locales';
import React from 'react';
import './App.css';
import {Route, Switch} from "react-router-dom";
import HomePage from './Pages/HomePage/HomePage';
import CostTrackingPage from './Pages/CostTrackingPage/CostTrackPage';
import Footer from './components/Footer/footer.component';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import Contact from './Pages/ContactPage/contact.component';
import InterestPage from './Pages/InterestPage/InterestPage';
import PolicySudoku from './Pages/PolicyPage/policy.jsx';
import PolicyList from './Pages/PolicyList/PolicyList';
import Sudoku from './Pages/AppIntroduction/Sudoku/Sudoku';
import FinanceAdvisor from './Pages/AppIntroduction/Finance/FinanceAdvisor';
import PolicyFinance from './Pages/PolicyPage/finance_policy.jsx'
import POS from './Pages/AppIntroduction/POS/Pos'
import PosSetUp from './Pages/AppIntroduction/POS/PosSetUp'
import POS_remote from './Pages/AppIntroduction/POS/POS_remote'
import CoffeeReport from './Pages/PolicyPage/coffee_report'
import UCoffee from './Pages/PolicyPage/u_coffee'
import CoffeeReportEULA from './Pages/PolicyPage/coffee_report_eula.jsx'
import PayDailyPolicy from './Pages/PolicyPage/cost_tracking.jsx'
import PayDaily from './Pages/AppIntroduction/PayDaily/pay_daily.jsx';
import DarkHorse from './Pages/AppIntroduction/DarkHorse/darkhorse.jsx';
import PolicyDarkHorse from './Pages/PolicyPage/dark_horse_policy.jsx';
import NeonCloud from './Pages/AppIntroduction/NeonCloud/neoncloud';
import PolicyNeonCloud from './Pages/PolicyPage/neon_cloud.jsx';
import GalaxyGallery from './Pages/AppIntroduction/GalaxyGallery/GalaxyGallery';
import GalaxyGalleryPolicy from './Pages/PolicyPage/galaxy_gallery';
import RandomRover from './Pages/AppIntroduction/RandomRover/RandomRover.jsx';
import RandomRoverPolicy from './Pages/PolicyPage/random_rover';
import SudokuZen from './Pages/AppIntroduction/SudokuZen/SudokuZen.jsx';
import PolicySudokuZen from './Pages/PolicyPage/suduku_zen_policy.jsx';
import WordSearch from './Pages/AppIntroduction/WordSearch/WordSearch.jsx';
import PolicyWordSearch from './Pages/PolicyPage/wordsearch.jsx';
import TidyMac from './Pages/AppIntroduction/TidyMac/tidy_mac.jsx';
import PolicyTidyMac from './Pages/PolicyPage/tidy_mac.jsx';
import Tidora from './Pages/AppIntroduction/Tidora/tidora.jsx';
import PolicyTidora from './Pages/PolicyPage/tidora.jsx';
import TidoraEULA from './Pages/PolicyPage/tidora_eula.jsx';
import Folio from './Pages/AppIntroduction/Folio/folio.jsx';
import PolicyFolio from './Pages/PolicyPage/folio.jsx';
import BattleShipPirateWar from './Pages/AppIntroduction/BattleShipPirateWar/battle_ship_pirate_war.jsx';
import PolicyBattleShipPirateWar from './Pages/PolicyPage/battle_ship_pirate_war.jsx';
import Vola from './Pages/AppIntroduction/Vola/vola.jsx';
import PolicyVola from './Pages/PolicyPage/vola.jsx';
import VolaEULA from './Pages/PolicyPage/vola_eula.jsx';
import SandTales from './Pages/AppIntroduction/SandTales/sandtales';
import SandTalesPrivacy from './Pages/PolicyPage/sandtales';
import PocketBloom from './Pages/AppIntroduction/PocketBloom/pocket_bloom.jsx';
import PolicyPocketBloom from './Pages/PolicyPage/pocket_bloom.jsx';
import HorologyStudio from './Pages/AppIntroduction/HorologyStudio/horology.jsx';
import PolicyHorologyStudio from './Pages/PolicyPage/horology_studio.jsx';
import OAnQuan from './Pages/AppIntroduction/OAnQuan/o_an_quan';
import PolicyOAnQuan from './Pages/PolicyPage/o_an_quan';
import { MetroAtlasPrivacy, MetroAtlasTerms } from './Pages/PolicyPage/metro_atlas';
import SiteMetadata from './components/SiteMetadata';
import ProfessionalPage, { NotFound } from './Pages/Professional/ProfessionalPage';
import { professionalPages } from './Pages/Professional/content';


function App() {
  return (
    <div className="App">
      <ScrollToTop />
      <SiteMetadata />
      <Switch>
      {Object.keys(professionalPages).map(path => <Route exact path={path} component={ProfessionalPage} key={path} />)}
      <Route exact path='/' component={HomePage}  />
      <Route exact path='/cost-tracking' component={CostTrackingPage}  />
      <Route exact path='/contact' component={Contact} />
      <Route exact path='/interest-cal' component={InterestPage} />
      <Route exact path='/policy' component={PolicyList} />
      <Route exact path='/policy/metro-atlas' component={MetroAtlasPrivacy} />
      <Route exact path='/policy/metro-atlas-eula' component={MetroAtlasTerms} />
      <Route exact path='/policy/sudoku' component={PolicySudoku} />
      <Route exact path='/policy/finance-advisor' component={PolicyFinance} />
      <Route exact path='/sudoku' component={Sudoku} />
      <Route exact path='/finance-advisor' component={FinanceAdvisor} />
      <Route exact path='/u-coffee' component={POS} />
      <Route exact path='/ucoffee-setup' component={PosSetUp} />
      <Route exact path='/ucoffee-remote' component={POS_remote} />
      <Route exact path='/policy/coffee-report' component={CoffeeReport} />
      <Route exact path='/policy/ucoffee' component={UCoffee} />
      <Route exact path='/policy/ucoffee-eula' component={CoffeeReportEULA} />
      <Route exact path='/policy/pay-daily' component={PayDailyPolicy} />
      <Route exact path='/pay-daily' component={PayDaily} />
      <Route exact path='/policy/dark-horse' component={PolicyDarkHorse} />
      <Route exact path='/dark-horse' component={DarkHorse} />
      <Route exact path='/policy/neon-cloud' component={PolicyNeonCloud} />
      <Route exact path='/neon-cloud' component={NeonCloud} />
      {galaxyLocales.map(locale => <Route exact path={locale.path.replace(/\/$/, '')} component={GalaxyGallery} key={locale.code} />)}
      <Route exact path='/policy/galaxy-gallery' component={GalaxyGalleryPolicy} />
      <Route exact path='/random-rover' component={RandomRover} />
      <Route exact path='/policy/random-rover' component={RandomRoverPolicy} />
      <Route exact path='/sudoku-zen' component={SudokuZen} />
      <Route exact path='/policy/sudoku-zen' component={PolicySudokuZen} />
      <Route exact path='/wordsearch' component={WordSearch} />
      <Route exact path='/policy/wordsearch' component={PolicyWordSearch} />
      <Route exact path='/tidy-mac' component={TidyMac} />
      <Route exact path='/policy/tidy-mac' component={PolicyTidyMac} />
      <Route exact path='/tidora' component={Tidora} />
      <Route exact path='/policy/tidora' component={PolicyTidora} />
      <Route exact path='/policy/tidora-eula' component={TidoraEULA} />
      <Route exact path='/folio' component={Folio} />
      <Route exact path='/policy/folio' component={PolicyFolio} />
      <Route exact path='/battle-ship-pirate-war' component={BattleShipPirateWar} />
      <Route exact path='/policy/battle-ship-pirate-war' component={PolicyBattleShipPirateWar} />
      {volaLocales.map(locale => <Route exact path={locale.path.replace(/\/$/, '')} component={Vola} key={locale.code} />)}
      <Route exact path='/policy/vola' component={PolicyVola} />
      <Route exact path='/policy/vola-eula' component={VolaEULA} />
      <Route exact path='/sandtales' component={SandTales} />
      <Route exact path='/vi/sandtales' component={SandTales} />
      <Route exact path='/policy/sandtales' component={SandTalesPrivacy} />
      <Route exact path='/vi/policy/sandtales' component={SandTalesPrivacy} />
      <Route exact path='/pocket-bloom' component={PocketBloom} />
      <Route exact path='/policy/pocket-bloom' component={PolicyPocketBloom} />
      {horologyLocales.map(locale => <Route exact path={locale.path.replace(/\/$/, '')} component={HorologyStudio} key={locale.code} />)}
      <Route exact path='/policy/horology-studio' component={PolicyHorologyStudio} />
      <Route exact path='/o-an-quan' component={OAnQuan} />
      <Route exact path='/en/o-an-quan' component={OAnQuan} />
      <Route exact path='/policy/o-an-quan' component={PolicyOAnQuan} />
      <Route exact path='/en/policy/o-an-quan' component={PolicyOAnQuan} />
      <Route component={NotFound} />
      </Switch>
      <Footer />
    </div>
  );
}

export default App;
