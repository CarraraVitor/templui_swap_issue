package main

import (
	"net/http"
	"tuissue/example"
)

func main() {
	app := http.NewServeMux()
	app.Handle(
		"GET /assets/",
		http.StripPrefix("/assets/", http.FileServer(http.Dir("assets/"))),
	)

	app.HandleFunc("/", handlePage)
	app.HandleFunc("/changeBody", handleSwap)
	http.ListenAndServe("localhost:8000", app)
}

func handlePage(w http.ResponseWriter, r *http.Request) {
	example.PageExample().Render(r.Context(), w)
}

func handleSwap(w http.ResponseWriter, r *http.Request) {
	example.Change().Render(r.Context(), w)
}
