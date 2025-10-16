<?php

use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\CustomerController;
use App\Http\Controllers\Api\V1\DocumentController;
use App\Http\Controllers\Api\V1\ImportController;
use App\Http\Controllers\Api\V1\InvoiceController;
use App\Http\Controllers\Api\V1\PaymentController;
use App\Http\Controllers\Api\V1\VehicleController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function (): void {
    Route::post('auth/register', [AuthController::class, 'register']);
    Route::post('auth/login', [AuthController::class, 'login']);
    Route::post('auth/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
    Route::get('auth/csrf-cookie', [AuthController::class, 'csrf']);

    Route::middleware(['auth:sanctum', 'verified'])->group(function (): void {
        Route::apiResource('customers', CustomerController::class);
        Route::apiResource('vehicles', VehicleController::class);
        Route::apiResource('imports', ImportController::class);

        Route::post('imports/{import}/transition', [ImportController::class, 'transition'])
            ->name('imports.transition');

        Route::get('imports/{import}/timeline', [ImportController::class, 'timeline'])
            ->name('imports.timeline');

        Route::get('imports/{import}/documents', [DocumentController::class, 'index']);
        Route::post('imports/{import}/documents', [DocumentController::class, 'store']);
        Route::get('imports/{import}/documents/{document}', [DocumentController::class, 'show']);

        Route::apiResource('invoices', InvoiceController::class);
        Route::post('invoices/{invoice}/pay', [PaymentController::class, 'store']);
    });
});
