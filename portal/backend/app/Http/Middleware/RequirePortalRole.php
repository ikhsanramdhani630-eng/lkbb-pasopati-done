<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RequirePortalRole
{
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $account = $request->attributes->get('portalAccount');

        if (! $account || ! in_array($account->role, $roles, true)) {
            return response()->json(['message' => 'Akses ditolak.'], 403);
        }

        return $next($request);
    }
}
