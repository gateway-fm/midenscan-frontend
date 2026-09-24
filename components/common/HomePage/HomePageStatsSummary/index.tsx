import React, { useEffect } from "react";
import {
  graphql,
  PreloadedQuery,
  usePreloadedQuery,
  useQueryLoader,
} from "react-relay";

import { HomePageStatsSummaryOverviewStatsQuery } from "libs/types/__generated__/HomePageStatsSummaryOverviewStatsQuery.graphql";
import { HomePageStatsSummaryContainer } from "./HomePageStatsSummaryContainer";
import { HomePageStatsSummaryContainerSkeleton } from "./HomePageStatsSummaryContainerSkeleton";
import { HOME_PAGE_REFRESH_INTERVAL_MS } from "components/common/HomePage/constants";

const HomePageStatsSummaryOverviewStatsQueryGRAPHQL = graphql`
  query HomePageStatsSummaryOverviewStatsQuery {
    overviewStats {
      ...useHomePageStatsInfoFragment_overviewStats
      ...HomePageStatsTPSItemFragment_overviewStats
    }
  }
`;

function HomePageStatsSummaryInner({
  queryReference,
}: {
  queryReference: PreloadedQuery<HomePageStatsSummaryOverviewStatsQuery>;
}) {
  const overviewStatsData = usePreloadedQuery(
    HomePageStatsSummaryOverviewStatsQueryGRAPHQL,
    queryReference
  );

  return (
    <HomePageStatsSummaryContainer
      overviewStatsData={overviewStatsData}
      loading={false}
    />
  );
}

function HomePageStatsSummaryLoader({
  imediatelyLoad = true,
}: {
  imediatelyLoad?: boolean;
}) {
  const [queryReference, loadQuery] =
    useQueryLoader<HomePageStatsSummaryOverviewStatsQuery>(
      HomePageStatsSummaryOverviewStatsQueryGRAPHQL
    );

  useEffect(() => {
    if (imediatelyLoad) {
      loadQuery({}, { fetchPolicy: "network-only" });
    }

    const intervalId = setInterval(() => {
      loadQuery({}, { fetchPolicy: "network-only" });
    }, HOME_PAGE_REFRESH_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [loadQuery]);

  if (!queryReference) {
    return <HomePageStatsSummaryContainerSkeleton />;
  }

  return <HomePageStatsSummaryInner queryReference={queryReference} />;
}

interface HomePageErrorBoundaryProps {}

interface HomePageErrorBoundaryState {
  hasError: boolean;
}

class HomePageErrorBoundary extends React.Component<
  HomePageErrorBoundaryProps,
  HomePageErrorBoundaryState
> {
  public state: HomePageErrorBoundaryState = {
    hasError: false,
  };

  constructor(props: HomePageErrorBoundaryProps) {
    super(props);
  }

  static getDerivedStateFromError(error: Error) {
    console.error("Error in HomePageStatsSummary:", error);
    return { hasError: true };
  }

  render() {
    return <HomePageStatsSummaryLoader imediatelyLoad={!this.state.hasError} />
  }
}

export function HomePageStatsSummary() {
  return <HomePageErrorBoundary/>
}
