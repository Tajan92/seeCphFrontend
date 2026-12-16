import AddressFetch from "./address-fetch";
import styles from "../create-event/event-info/event-info.module.css"


function AutoCheckoutAddress(setAddress, zip, setZip, city, setCity) { 
  return (
    <>
        <AddressFetch
            onSelect={(addr) => {
                setAddress(`${addr.data.vejnavn} ${addr.data.husnr}, ${addr.data.etage}, ${addr.data.dør}`)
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