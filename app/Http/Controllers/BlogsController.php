<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class BlogsController extends Controller
{
    public function index()
    {
        // In a real app, fetch posts from DB. For now we render the page shell.
        return Inertia::render('blogs');
    }
}
