import ticketImage from ".././assets/images/pattern-ticket.svg";
import logoMark from ".././assets/images/logo-mark.svg";
import githubIcon from ".././assets/images/icon-github.svg";

import type { FormData } from "../App";

interface Props {
  values: FormData;
}

const TicketPreview = ({ values }: Props) => {
  const { fullName, email, avatar: avatarUrl, userName } = values;

  return (
    <div className="ticket-preview">
      <h2 className="ticket__title">
        Congrats, <span className="text-grad">{fullName}</span>! Your ticket is
        ready.
      </h2>
      <p className="ticket__text">
        We've emailed your ticket to{" "}
        <span className="color-orange">{email}</span> and will send updates in
        the run up to the event.
      </p>

      <div className="ticket">
        <img className="ticket__img" src={ticketImage} alt="" />
        <div className="ticket__info">
          <img src={logoMark} alt="" />
          <h3 className="ticket__label">Coding Conf</h3>
          <p className="ticket__date">Jan 31, 2025 / Austin, TX</p>
        </div>
        <div className="ticket__holder">
          <img src={avatarUrl} alt="" />
          <p className="ticket__name">Jonathan Kristof</p>
          <div className="ticket__socials">
            <img className="ticket__icon" src={githubIcon} alt="" />
            <p className="ticket__username">{userName}</p>
          </div>
        </div>
        <p className="ticket__id">#01609</p>
      </div>
    </div>
  );
};

export default TicketPreview;
