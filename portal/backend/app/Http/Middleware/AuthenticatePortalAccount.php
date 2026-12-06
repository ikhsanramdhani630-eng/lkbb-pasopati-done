<?php

namespace App\Http\Middleware;

use App\Models\PortalAccount;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AuthenticatePortalAccount
{
    public function handle(Request $request, Closure $next): Response
    {
        $accountId = $request->session()->get('portal_account_id');
        $account = $accountId ? PortalAccount::find($accountId) : null;

        if (! $account) {
            $request->session()->forget('portal_account_id');

            return response()->json(['message' => 'Autentikasi diperlukan.'], 401);
        }

        $request->attributes->set('portalAccount', $account);

        return $next($request);
    }
}
