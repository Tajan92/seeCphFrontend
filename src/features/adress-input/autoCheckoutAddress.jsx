import AddressFetch from "./address-fetch";
import { useState } from "react";
import styles from "../create-event/event-info/event-info.module.css"


function AutoCheckoutAddress() {
    const [zip, setZip] = useState('');
    const [city, setCity] = useState('');
    
  return (
    <>
      <AddressFetch
        onSelect={(addr) => {
          setZip(addr.data.postnr);
          setCity(addr.data.postnrnavn);
        }}
      />
      <input className={styles.input} value={zip} readOnly placeholder="Post code" />
          <input className={styles.input} value={city} readOnly placeholder="City" />
    </>
  );
}

export default AutoCheckoutAddress; 