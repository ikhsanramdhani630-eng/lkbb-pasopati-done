<p align="center"><a href="https://laravel.com" target="_blank"><img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400" alt="Laravel Logo"></a></p>

<p align="center">
<a href="https://github.com/laravel/framework/actions"><img src="https://github.com/laravel/framework/workflows/tests/badge.svg" alt="Build Status"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/dt/laravel/framework" alt="Total Downloads"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/v/laravel/framework" alt="Latest Stable Version"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/l/laravel/framework" alt="License"></a>
</p>

## About Laravel

## Portal account setup

The portal has no default PINs or school passwords. The portal database must be separate from the voting database (`lkbb_voting`). Configure `.env` for the portal MySQL database (`lkbb_portal`) before running migrations; do not use `migrate:fresh` on a database containing data.

```powershell
php artisan migrate --force
php artisan portal:account admin admin
php artisan portal:account juri1 judge1
php artisan portal:account juri2 judge2
php artisan portal:account juri-varfor judge_varfor
php artisan portal:account juri-kostum judge_kostum_makeup
php artisan portal:account sd01 school --school=SD-01
```

Each command prompts for the secret without echoing it. Admin/Juri PINs must be exactly 8 digits; choose a different PIN for each role. School passwords remain at least 12 characters. Never reuse the old PINs or school passwords; they were exposed in client code. Create one school account per school with the matching `--school` ID.

On the first administrator login, an empty portal state is initialized with the official school list and scoring matrix. This does not restore old accounts, scores, or saved records. Administrators manage the school metadata and score matrix; judges can only save their assigned scoring category:

- `judge1`: PBB and Komandan, Juri 1
- `judge2`: PBB and Komandan, Juri 2
- `judge_varfor`: Variasi and Formasi
- `judge_kostum_makeup`: Kostum and Makeup

Score drafts and category submissions are validated and saved by the Laravel API. A submitted category is locked until an administrator explicitly unlocks it. School accounts can read only the report assigned to their `school_id`.

The API uses server-side sessions and CSRF protection. Keep Laravel private behind the Next.js rewrite/reverse proxy, set `LARAVEL_API_URL` on the Next.js server, and enable HTTPS for `SESSION_SECURE_COOKIE=true`. The PHPUnit configuration forces an in-memory SQLite database and bypasses any cached local database configuration; tests must never run against the local or production database.

## About Laravel

Laravel is a web application framework with expressive, elegant syntax. We believe development must be an enjoyable and creative experience to be truly fulfilling. Laravel takes the pain out of development by easing common tasks used in many web projects, such as:

- [Simple, fast routing engine](https://laravel.com/docs/routing).
- [Powerful dependency injection container](https://laravel.com/docs/container).
- Multiple back-ends for [session](https://laravel.com/docs/session) and [cache](https://laravel.com/docs/cache) storage.
- Expressive, intuitive [database ORM](https://laravel.com/docs/eloquent).
- Database agnostic [schema migrations](https://laravel.com/docs/migrations).
- [Robust background job processing](https://laravel.com/docs/queues).
- [Real-time event broadcasting](https://laravel.com/docs/broadcasting).

Laravel is accessible, powerful, and provides tools required for large, robust applications.

## Learning Laravel

Laravel has the most extensive and thorough [documentation](https://laravel.com/docs) and video tutorial library of all modern web application frameworks, making it a breeze to get started with the framework. You can also check out [Laravel Learn](https://laravel.com/learn), where you will be guided through building a modern Laravel application.

If you don't feel like reading, [Laracasts](https://laracasts.com) can help. Laracasts contains thousands of video tutorials on a range of topics including Laravel, modern PHP, unit testing, and JavaScript. Boost your skills by digging into our comprehensive video library.

## Laravel Sponsors

We would like to extend our thanks to the following sponsors for funding Laravel development. If you are interested in becoming a sponsor, please visit the [Laravel Partners program](https://partners.laravel.com).

### Premium Partners

- **[Vehikl](https://vehikl.com)**
- **[Tighten Co.](https://tighten.co)**
- **[Kirschbaum Development Group](https://kirschbaumdevelopment.com)**
- **[64 Robots](https://64robots.com)**
- **[Curotec](https://www.curotec.com/services/technologies/laravel)**
- **[DevSquad](https://devsquad.com/hire-laravel-developers)**
- **[Redberry](https://redberry.international/laravel-development)**
- **[Active Logic](https://activelogic.com)**

## Contributing

Thank you for considering contributing to the Laravel framework! The contribution guide can be found in the [Laravel documentation](https://laravel.com/docs/contributions).

## Code of Conduct

In order to ensure that the Laravel community is welcoming to all, please review and abide by the [Code of Conduct](https://laravel.com/docs/contributions#code-of-conduct).

## Security Vulnerabilities

If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
