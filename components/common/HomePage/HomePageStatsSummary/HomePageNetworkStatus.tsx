import React, { useEffect } from "react";
import {
  graphql,
  PreloadedQuery,
  useFragment,
  usePreloadedQuery,
  useQueryLoader,
} from "react-relay";
import { HOME_PAGE_NETWORK_STATUS_REFRESH_INTERVAL_MS } from "components/common/HomePage/constants";
import { HomePageNetworkStatusQuery } from "libs/types/__generated__/HomePageNetworkStatusQuery.graphql";
import { HomePageNetworkStatusFragment_networkStatus$key } from "libs/types/__generated__/HomePageNetworkStatusFragment_networkStatus.graphql";

const HomePageNetworkStatusQueryGRAPHQL = graphql`
  query HomePageNetworkStatusQuery {
    networkStatus {
      ...HomePageNetworkStatusFragment_networkStatus
    }
  }
`;

const HomePageNetworkStatusFragmentGRAPHQL = graphql`
  fragment HomePageNetworkStatusFragment_networkStatus on NetworkStatus {
    status
    dashboard_url
    rpc {
      version
    }
  }
`;

type StatusTone = {
  badge: string;
  dot: string;
  text: string;
};

function getStatusTone(status?: string): StatusTone {
  const value = status?.toLowerCase() ?? "";
  if (value.includes("healthy")) {
    return {
      badge: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-200",
      dot: "bg-green-500",
      text: "text-green-800 dark:text-green-200",
    };
  }
  if (value.includes("degraded")) {
    return {
      badge: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200",
      dot: "bg-amber-500",
      text: "text-amber-800 dark:text-amber-200",
    };
  }
  return {
    badge: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200",
    dot: "bg-red-500",
    text: "text-red-800 dark:text-red-200",
  };
}

function SkeletonLine({ className }: { className?: string }) {
  return (
    <div className={`h-4 rounded bg-gray-100 dark:bg-gray-800 animate-pulse ${className ?? ""}`}></div>
  );
}

function HomePageNetworkStatusView({
  networkStatusKey,
  loading,
}: {
  networkStatusKey: Nullable<HomePageNetworkStatusFragment_networkStatus$key>;
  loading: boolean;
}) {
  const networkStatus = useFragment(
    HomePageNetworkStatusFragmentGRAPHQL,
    networkStatusKey
  );

  const tone = getStatusTone(networkStatus?.status);

  return (
    <div className="w-full sm:w-auto sm:min-w-[240px] px-4 py-3">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        {loading ? (
          <div className="flex items-center gap-3">
            <SkeletonLine className="w-20 h-6" />
            <SkeletonLine className="w-24 h-6" />
          </div>
        ) : (
          <>
            {networkStatus?.dashboard_url ? (
              <a
                href={networkStatus.dashboard_url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${tone.badge}`}
              >
                <span className={`h-2 w-2 rounded-full ${tone.dot}`} aria-hidden />
                {networkStatus.status ?? "Unknown"}
              </a>
            ) : (
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${tone.badge}`}
              >
                <span className={`h-2 w-2 rounded-full ${tone.dot}`} aria-hidden />
                {networkStatus?.status ?? "Unknown"}
              </span>
            )}
            {networkStatus?.rpc?.version && (
              <>
                <span className="text-gray-400 dark:text-gray-500">•</span>
                <span className="text-gray-400 dark:text-gray-600">v{networkStatus.rpc.version}</span>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function HomePageNetworkStatusInner({
  queryReference,
}: {
  queryReference: PreloadedQuery<HomePageNetworkStatusQuery>;
}) {
  const data = usePreloadedQuery(
    HomePageNetworkStatusQueryGRAPHQL,
    queryReference
  );

  return (
    <HomePageNetworkStatusView
      networkStatusKey={data?.networkStatus ?? null}
      loading={false}
    />
  );
}

function HomePageNetworkStatusLoader({ imediatelyLoad = true }: { imediatelyLoad?: boolean }) {
  const [queryReference, loadQuery] =
    useQueryLoader<HomePageNetworkStatusQuery>(
      HomePageNetworkStatusQueryGRAPHQL
    );

  useEffect(() => {
    if (imediatelyLoad) {
      loadQuery({}, { fetchPolicy: "network-only" });
    }

    const intervalId = setInterval(() => {
      loadQuery({}, { fetchPolicy: "network-only" });
    }, HOME_PAGE_NETWORK_STATUS_REFRESH_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [loadQuery]);

  if (!queryReference) {
    return (
      <HomePageNetworkStatusView
        networkStatusKey={null}
        loading={true}
      />
    );
  }

  return <HomePageNetworkStatusInner queryReference={queryReference} />;
}

interface HomePageNetworkStatusErrorBoundaryProps {}

interface HomePageNetworkStatusErrorBoundaryState {
  hasError: boolean;
}

class HomePageNetworkStatusErrorBoundary extends React.Component<
  HomePageNetworkStatusErrorBoundaryProps,
  HomePageNetworkStatusErrorBoundaryState
> {
  public state: HomePageNetworkStatusErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(error: Error) {
    console.error("Error in HomePageNetworkStatus:", error);
    return { hasError: true };
  }

  render() {
    return <HomePageNetworkStatusLoader imediatelyLoad={!this.state.hasError} />;
  }
}

export function HomePageNetworkStatus() {
  return <HomePageNetworkStatusErrorBoundary />;
}
