import DeleteBtn from "../../components/delete-btn/delete-btn";
import styles from "./user-info-table.module.css";

function UserInfoTable({ selected, errorMessageDelete, errorMessageStatus, deleteUser, changeToActive }) {
    
    
    return ( 
        <>
            {selected ? (
            <section className={styles.card}>
                
                <h2 className={styles.cardTitle}>Info</h2>
                    <div className={styles.deletePosition}>
                    <DeleteBtn onClick={() => deleteUser(selected)} />
                </div>
                    <table className={styles.infoTable}>
                        <tbody>
                            {selected.organizerName &&
                                <tr>
                                    <th scope="row">Organization</th>
                                    <td>{selected.organizerName}</td>
                                </tr>
                            }
                            <tr>
                                <th scope="row">Name</th>
                                <td>{selected.name}</td>
                            </tr>
                            <tr>
                                <th scope="row">Email</th>
                                <td><a href={`mailto:${selected.email}`}>{selected.email}</a></td>
                            </tr>
                            <tr>
                                <th scope="row">Phone</th>
                                <td>{selected.phone}</td>
                            </tr>
                            {selected.status &&
                            <tr>
                                <th scope="row">Status</th>
                                <td>{selected.status} {selected.status === "PENDING" ? <button onClick={() => changeToActive(selected)} className={styles.changeBtn}>Change to ACTIVE</button> : <></>}</td>
                            </tr>
                            }
                        </tbody>
                    </table>
                    {errorMessageStatus && <h3 className={styles.errorMessage}>{errorMessageStatus}</h3>}
                    {errorMessageDelete && <h3 className={styles.errorMessage}>{errorMessageDelete}</h3>}                                       
            </section>
                ) : (
                    <p>Choose a user to see their info.</p>
            )}
        </>
     );
}

export default UserInfoTable;