import Link from "next/link";
import ContactAddressCard from "./ContactAddressCard";

const ContactAdress = () => {
  return (
    <div className="contact_cards__style bg-body-3 section_gap_y_top__2 section_gap_y_bottom__1">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6 text-center">
            <h2 className="contact__title">We &apos;re here for you</h2>
            <p className="disc-text-2 pt-2">
              We are located in <strong>3 offices</strong>
            </p>
          </div>
        </div>
        <div className="row pt-50 gy-4">
          <ContactAddressCard
            location="Lorem epsuim"
            address="Lorem epsuim"
            country="Lorem epsuim"
            MapLink="#"
            email="Loremepsuim@gmail.com"
          />

          <ContactAddressCard
            location="Lorem epsuim"
            address="Lorem epsuim"
            country="Lorem epsuim"
            MapLink="#"
            email="Loremepsuim@gmail.com"
          />

          <ContactAddressCard
            location="Lorem epsuim"
            address="Lorem epsuim"
            country="Lorem epsuim"
            MapLink="#"
            email="Loremepsuim@gmail.com"
          />
        </div>
      </div>
    </div>
  );
};
export default ContactAdress;
