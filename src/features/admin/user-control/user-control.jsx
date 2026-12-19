import styles from "./user-control.module.css"
import UserInfoTable from "../../user-info-table/user-info-table";
import { useState, useEffect } from "react";
import { fetchData } from "../../../util/api/fetch";
import facade from "../../../util/api/apiFacade";

function UserControl() {
    const [users, setUsers] = useState([]);
    const [selectedId, setSelectedId] = useState("");
    const [errorMessageDelete, setErrorMessageDelete] = useState("");
    const selected = users.find((user) => user.id == selectedId);

    useEffect(() => {
        fetchData("/users", (data) => setUsers(data ?? []), "GET", null, facade.getToken())
            .catch(() => {});
    }, []);

    const deleteUser = (user) => {
    if (!confirm(`Delete "${user.name}"? This can't be undone.`)) return;

    fetchData(`/users/${user.id}`, () => {}, "DELETE", null, facade.getToken())
        .then(() => {
            setUsers((list) => list.filter((o) => o?.id !== user.id));
            setSelectedId("");
        })
        .catch((err) => setErrorMessageDelete(err.error ?? "An error occured under deletion, try again"));
    };


    return ( 
        <div className={styles.wrapper}>
            <section className={styles.card}>
                <h2 className={styles.cardTitle}>Organizers</h2>
                <div className={styles.grid}>
                    <label className={styles.label}>
                        Users
                        <select className={styles.input} value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
                            <option value="">Choose a user</option>
                            {users.map((active) => (
                                <option key={active.id} value={active.id}>{active.name}</option>
                            ))}
                        </select>
                    </label>
                </div>
            </section>
            <UserInfoTable selected={selected} errorMessageDelete={errorMessageDelete}  deleteUser={deleteUser}/>    
        </div>
     );
}

export default UserControl;