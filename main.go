package main

import (
	"context"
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
	app.HandleFunc("/changeBody", handleChangeBody)
	http.ListenAndServe("localhost:8000", app)
}

func handlePage(w http.ResponseWriter, r *http.Request) {
	example.PageExample().Render(context.Background(), w)
}

func handleChangeBody(w http.ResponseWriter, r *http.Request) {
	example.Change().Render(context.Background(), w)
}
