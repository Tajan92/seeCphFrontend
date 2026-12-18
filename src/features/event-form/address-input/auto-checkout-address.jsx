import AddressFetch from "./address-fetch.jsx";
import styles from "../event-info/event-info.module.css"


function AutoCheckoutAddress({ setAddress, zip, setZip, city, setCity, address}) { 
  return (
    <>
      <AddressFetch 
            address={address}
            onSelect={(addr) => {
                const d = addr.data;
                const floorAndDoor = [d.etage, d.dør].filter(Boolean).join(" ");
                setAddress(floorAndDoor ? `${d.vejnavn} ${d.husnr}, ${floorAndDoor}` : `${d.vejnavn} ${d.husnr}`);
                setZip(d.postnr);
                setCity(d.postnrnavn);
            }}
        />
        <input className={styles.input} value={zip ?? ""} readOnly placeholder="Post code" />
        <input className={styles.input} value={city ?? ""} readOnly placeholder="City" />
    </>
  );
}

export default AutoCheckoutAddress; 