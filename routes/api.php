<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


Route::get('/test-data', function (Request $request) {
    return [
        'item_id' => $request->item_id,
        'message' => 'API called when Tab 2 opened with '.$request->item_id
    ];
});

