package main

import (
    "encoding/json"
    "log"
    "net/http"
    "os"
    "time"

    "github.com/gorilla/mux"
)

type Device struct {
    ID          string    `json:"id"`
    Name        string    `json:"name"`
    Type        string    `json:"type"`
    Location    string    `json:"location,omitempty"`
    Tags        []string  `json:"tags,omitempty"`
    LastSeen    time.Time `json:"lastSeen"`
    Status      string    `json:"status"`
    FirmwareVer string    `json:"firmwareVersion,omitempty"`
}

var devices = []Device{}

func main() {
    r := mux.NewRouter()

    r.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("Content-Type", "application/json")
        _ = json.NewEncoder(w).Encode(map[string]string{"status": "ok"})
    }).Methods("GET")

    r.HandleFunc("/devices", listDevices).Methods("GET")
    r.HandleFunc("/devices", registerDevice).Methods("POST")

    port := os.Getenv("PORT")
    if port == "" {
        port = "8080"
    }

    log.Printf("Device Registry listening on :%s", port)
    if err := http.ListenAndServe(":"+port, r); err != nil {
        log.Fatal(err)
    }
}

func listDevices(w http.ResponseWriter, r *http.Request) {
    w.Header().Set("Content-Type", "application/json")
    _ = json.NewEncoder(w).Encode(devices)
}

func registerDevice(w http.ResponseWriter, r *http.Request) {
    var d Device
    if err := json.NewDecoder(r.Body).Decode(&d); err != nil {
        http.Error(w, err.Error(), http.StatusBadRequest)
        return
    }
    if d.ID == "" {
        http.Error(w, "id is required", http.StatusBadRequest)
        return
    }
    d.LastSeen = time.Now().UTC()
    if d.Status == "" {
        d.Status = "online"
    }
    devices = append(devices, d)
    w.Header().Set("Content-Type", "application/json")
    w.WriteHeader(http.StatusCreated)
    _ = json.NewEncoder(w).Encode(d)
}
