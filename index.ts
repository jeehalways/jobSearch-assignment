// A function that searches for jobs
// A function that runs our app
// the command to start everything
interface Job {
  headline: string;
  employer: {
    name: string;
  };
  workplace_address: {
    municipality: string;
  };
  publication_date: string;
}

interface JobSearchResponse {
  hits: Job[];
  total: number;
}

const searchJobs = async (
  keyword: string,
  city?: string,
  profession?: string
): Promise<void> => {
  try {
    let query = keyword;
    if (city) query += ` in ${city}`;
    if (profession) query += `${profession}`;

    const url = `https://jobsearch.api.jobtechdev.se/search?q=${encodeURIComponent(
      query
    )}&offset=0&limit=10`;

    const response = await fetch(url);
    if (!response.ok)
      throw new Error(`API request failed with status ${response.status}`);

    const data: JobSearchResponse = await response.json();

    console.log(`\nFound ${data.hits.length} jobs`);
    console.log("-".repeat(50));
    //console.log(data);

    data.hits.forEach((job: any, index: number) => {
      const pubDate = new Date(job.publication_date);
      //console.log("pubDate: ", pubDate);

      console.log(`${index + 1}. ${job.headline}`);
      console.log(`Company: ${job.employer.name}`);
      console.log(`Location: ${job.workplace_address.municipality}`);
      console.log(`Publication: ${pubDate.toISOString().split("T")[0]}`);
      console.log("-".repeat(50));
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error(
        "An error occurred while searching for jobs:",
        error.message
      );
    } else {
      console.error("And unexpected error occurred", error);
    }
  }
};

const runApp = (): void => {
  try {
    console.log("Welcome to the Job Search App!");
    console.log("This app searches for jobs using JobTeach API");
    const city = "Helsingborg";
    const profession = "Software Developer";

    searchJobs("Software Developer");

    searchJobs("", city, profession);
  } catch (error) {
    if (error instanceof Error) {
      console.error("An error occurred while running the app:", error.message);
    } else {
      console.error("An unexpected error occurred:", error);
    }
  }
};

runApp();
