<?php

use App\Http\Controllers\Api\PortalAuthController;
use App\Http\Controllers\Api\PortalStateController;
use Illuminate\Support\Facades\Route;

Route::get('/health', [PortalStateController::class, 'health']);

Route::middleware('web')->group(function () {
    Route::get('/auth/csrf', [PortalAuthController::class, 'csrf']);
    Route::post('/auth/login', [PortalAuthController::class, 'login'])->middleware('throttle:120,1');
    Route::get('/public/live-score', [PortalStateController::class, 'publicLiveScore']);

    Route::middleware('portal.auth')->group(function () {
        Route::get('/auth/me', [PortalAuthController::class, 'current']);
        Route::post('/auth/logout', [PortalAuthController::class, 'logout']);
        Route::get('/school/report', [PortalAuthController::class, 'schoolReport'])
            ->middleware('portal.role:school');

        Route::middleware('portal.role:admin,judge1,judge2,judge_varfor,judge_kostum_makeup')->group(function () {
            Route::get('/state', [PortalStateController::class, 'show']);
            Route::get('/schools', [PortalStateController::class, 'schools']);
            Route::get('/matrix', [PortalStateController::class, 'matrix']);
            Route::get('/rekap', [PortalStateController::class, 'rekap']);
            Route::get('/temp', [PortalStateController::class, 'temp']);
            Route::get('/live-score', [PortalStateController::class, 'liveScore']);
            Route::post('/scores/draft', [PortalStateController::class, 'saveScoreDraft']);
            Route::post('/scores/submit', [PortalStateController::class, 'submitScoreCategory']);
            Route::delete('/scores/drafts', [PortalStateController::class, 'clearScoreDrafts']);
        });

        Route::middleware('portal.role:admin')->group(function () {
            Route::post('/state', [PortalStateController::class, 'store']);
            Route::put('/schools', [PortalStateController::class, 'updateSchools']);
            Route::put('/matrix', [PortalStateController::class, 'updateMatrix']);
            Route::put('/live-score', [PortalStateController::class, 'updateLiveScore']);
            Route::post('/scores/unlock', [PortalStateController::class, 'unlockScoreSubmissions']);
        });
    });
});
