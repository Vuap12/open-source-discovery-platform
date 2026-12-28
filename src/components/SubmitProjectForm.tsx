"use client";

import {
  helpTypeLabels,
  helpTypes,
  maxProjectDescriptionLength,
  maxProjectNameLength,
} from "@/lib/listingRules";

export function SubmitProjectForm() {
  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-4">
        <label htmlFor="name" className="font-bold">
          Project Name
        </label>
        <input
          id="name"
          type="text"
          name="name"
          placeholder="Project Name"
          maxLength={maxProjectNameLength}
          className="border p-2"
        />
        <label htmlFor="repoUrl" className="font-bold">
          Repository URL
        </label>
        <input
          id="repoUrl"
          type="url"
          name="repoUrl"
          placeholder="Repository URL"
          className="border p-2"
        />
        <label htmlFor="description" className="font-bold">
          Project Description
        </label>
        <textarea
          id="description"
          name="description"
          placeholder="Project Description"
          maxLength={maxProjectDescriptionLength}
          className="border p-2"
        />
        <fieldset className="flex flex-col gap-2">
          <legend className="font-bold">What kind of help does the project need?</legend>
          {helpTypes.map((type) => (
            <label key={type} className="flex items-center gap-2">
              <input type="checkbox" name="helpTypes" value={type} />
              {helpTypeLabels[type]}
            </label>
          ))}
        </fieldset>
      </div>
      <p className="text-sm text-muted">
        Submissions are reviewed before they are listed. You will be able to
        track the review on GitHub.
      </p>
      <button type="submit" className="btn btn-primary">
        Submit project
      </button>
    </form>
  );
}
