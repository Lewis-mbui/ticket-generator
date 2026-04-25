import headerLogo from "./assets/images/logo-full.svg";
import FormDisplay from "./components/FormDisplay";
import TicketPreview from "./components/TicketPreview";

function App() {
  const isSubmitted = false;

  return (
    <div className="app">
      <div className="header">
        <a href="/">
          <img className="header__logo" src={headerLogo} alt="" />
        </a>
      </div>

      {!isSubmitted && <FormDisplay />}
      {isSubmitted && <TicketPreview />}
    </div>
  );
}

export default App;
