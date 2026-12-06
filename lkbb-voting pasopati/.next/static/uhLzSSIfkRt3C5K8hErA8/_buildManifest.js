self.__BUILD_MANIFEST = {
  "__rewrites": {
    "afterFiles": [
      {
        "source": "/api/auth/csrf"
      },
      {
        "source": "/api/auth/login"
      },
      {
        "source": "/api/auth/me"
      },
      {
        "source": "/api/auth/logout"
      },
      {
        "source": "/api/school/report"
      },
      {
        "source": "/api/health"
      },
      {
        "source": "/api/state"
      },
      {
        "source": "/api/schools"
      },
      {
        "source": "/api/matrix"
      },
      {
        "source": "/api/rekap"
      },
      {
        "source": "/api/temp"
      },
      {
        "source": "/api/live-score"
      },
      {
        "source": "/api/public/live-score"
      },
      {
        "source": "/api/scores/draft"
      },
      {
        "source": "/api/scores/submit"
      },
      {
        "source": "/api/scores/drafts"
      },
      {
        "source": "/api/scores/unlock"
      },
      {
        "source": "/portal.html",
        "destination": "/portal"
      }
    ],
    "beforeFiles": [],
    "fallback": []
  },
  "sortedPages": [
    "/_app",
    "/_error"
  ]
};self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()