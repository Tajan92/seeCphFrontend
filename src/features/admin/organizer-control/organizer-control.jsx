import { useEffect, useState } from "react";
import styles from "./organizer-control.module.css";
import { fetchData } from "../../../util/api/fetch";
import facade from "../../../util/api/apiFacade";
import EditOrganizerEvents from "./edit-organizer-events/edit-organizer-events";
import UserInfoTable from "../../user-info-table/user-info-table";

function OrganizerControl() {
    const [activeOrganizers, setActiveOrganizers] = useState([]);
    const [pendingOrganizers, setPendingOrganizers] = useState([]);
    const [selectedId, setSelectedId] = useState("");
    const [errorMessageStatus, setErrorMessageStatus] = useState("");
    const [errorMessageDelete, setErrorMessageDelete] = useState("");

    useEffect(() => {
        fetchData("/users/organizers?status=ACTIVE", (data) => setActiveOrganizers(data ?? []), "GET", null, facade.getToken())
            .catch(() => {});
        fetchData("/users/organizers?status=PENDING", (data) => setPendingOrganizers(data ?? []), "GET", null, facade.getToken())
            .catch(() => {});
    }, []);

    const selected = [...activeOrganizers, ...pendingOrganizers]
        .find((organizer) => organizer.id == selectedId);

    
    const deleteUser = (user) => {
    if (!confirm(`Delete "${user.organizerName}"? This can't be undone.`)) return;

    fetchData(`/users/${user.id}`, () => {}, "DELETE", null, facade.getToken())
        .then(() => {
            setActiveOrganizers((list) => list.filter((o) => o?.id !== user.id));
            setPendingOrganizers((list) => list.filter((o) => o?.id !== user.id));
            setSelectedId("");
        })
        .catch((err) => setErrorMessageDelete(err.error ?? "An error occured under deletion, try again"));
    };

    const changeToActive = (organizer) => {
        fetchData(
            `/users/${organizer.id}/status`,
            (updated) => {
                setPendingOrganizers((list) => list.filter((o) => o.id !== organizer.id));
                setActiveOrganizers((list) => [...list, updated]);
            },
            "PUT", { status: "ACTIVE" }, facade.getToken())
            .catch((err) => setErrorMessageStatus(err.error ?? "Could not change status"));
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
            
            <UserInfoTable selected={selected} errorMessageDelete={errorMessageDelete} errorMessageStatus={errorMessageStatus} deleteUser={deleteUser} changeToActive={changeToActive}/>
            
            <section className={styles.showBox}>
                {selected?.status === "ACTIVE" && (
                    <>
                        <h2 className={styles.cardTitle}>Events</h2>
                        <EditOrganizerEvents key={selected.id} selected={selected} />
                    </>
                )}
            </section>
        </div>
    );
}

export default OrganizerControl;