import { useEffect, useState } from "react";
import styles from "./organizer-control.module.css";
import { fetchData } from "../../../util/api/fetch";
import facade from "../../../util/api/apiFacade";
import EditOrganizerEvents from "./edit-organizer-events/edit-organizer-events";
import DeleteBtn from "../../../components/delete-btn/delete-btn";

function OrganizerControl() {
    const [activeOrganizers, setActiveOrganizers] = useState([]);
    const [pendingOrganizers, setPendingOrganizers] = useState([]);
    const [selectedId, setSelectedId] = useState("");

    useEffect(() => {
        fetchData("/users/organizers?status=ACTIVE", (data) => setActiveOrganizers(data ?? []), "GET", null, facade.getToken())
            .catch(() => {});
        fetchData("/users/organizers?status=PENDING", (data) => setPendingOrganizers(data ?? []), "GET", null, facade.getToken())
            .catch(() => {});
    }, []);

    const selected = [...activeOrganizers, ...pendingOrganizers]
        .find((organizer) => organizer.id == selectedId);

    
    const deleteOrganizer = (organizer) => {
    if (!confirm(`Delete "${organizer.organizerName}"? This can't be undone.`)) return;
    const id = organizer.id;

    fetchData(`/users/${id}`, () => {}, "DELETE", null, facade.getToken())
        .then(() => {
            setActiveOrganizers((list) => list.filter((o) => o?.id !== id));
            setPendingOrganizers((list) => list.filter((o) => o?.id !== id));
            setSelectedId("");
        })
        .catch((err) => console.error("Deleting organizer failed:", err));
    };

    return (
        <div className={styles.wrapper}>
            <section className={styles.card}>
                <h2 className={styles.cardTitle}>Organizers</h2>
                <div className={styles.grid}>
                    <label className={styles.label}>
                        Active organizers
                        <select className={styles.input} value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
                            <option value="">Choose an organizer</option>
                            {activeOrganizers.map((active) => (
                                <option key={active.id} value={active.id}>{active.organizerName}</option>
                            ))}
                        </select>
                    </label>

                    <label className={styles.label}>
                        Pending organizers
                        <select className={styles.input} value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
                            <option value="">Choose an organizer</option>
                            {pendingOrganizers.map((pending) => (
                                <option key={pending.id} value={pending.id}>{pending.organizerName}</option>
                            ))}
                        </select>
                    </label>
                </div>
            </section>

            <section className={styles.card}>
                
                <h2 className={styles.cardTitle}>Info</h2>
                {selected ? (
                    <>
                    <div className={styles.deletePosition}>
                    <DeleteBtn onClick={() => deleteOrganizer(selected)} />
                </div>
                    <table className={styles.infoTable}>
                        <tbody>
                            <tr>
                                <th scope="row">Organization</th>
                                <td>{selected.organizerName}</td>
                            </tr>
                            <tr>
                                <th scope="row">Contact name</th>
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
                            <tr>
                                <th scope="row">Status</th>
                                <td>{selected.status}</td>
                            </tr>
                        </tbody>
                        </table>
                        </>
                ) : (
                    <p>Choose an organizer to see their info.</p>
                )}
            </section>

            <section>
                <h2 className={styles.cardTitle}>Events</h2>
                {selected ? <EditOrganizerEvents selected={selected} /> : <></>}
            </section>
        </div>
    );
}

export default OrganizerControl;