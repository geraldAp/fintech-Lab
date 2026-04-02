import type { Module } from "@/types/learning"
import { parseLesson } from "@/lib/parse-lesson"

import howTypeScriptWorksRaw from "./lessons/typescript-platform/how-typescript-works.md?raw"
import developmentEnvironmentRaw from "./lessons/typescript-platform/development-environment.md?raw"
import yourFirstProgramRaw from "./lessons/typescript-platform/your-first-program.md?raw"
import tsconfigBuildToolsRaw from "./lessons/typescript-platform/tsconfig-and-build-tools.md?raw"

import variablesRaw from "./lessons/typescript-basics/variables-and-everyday-types.md?raw"
import operatorsRaw from "./lessons/typescript-basics/operators-and-expressions.md?raw"
import controlFlowRaw from "./lessons/typescript-basics/control-flow.md?raw"
import loopsRaw from "./lessons/typescript-basics/loops.md?raw"
import arraysObjectsRaw from "./lessons/typescript-basics/arrays-and-objects.md?raw"

import classesObjectsRaw from "./lessons/oop/classes-and-objects.md?raw"
import encapsulationRaw from "./lessons/oop/encapsulation.md?raw"
import inheritanceRaw from "./lessons/oop/inheritance.md?raw"
import polymorphismRaw from "./lessons/oop/polymorphism.md?raw"
import interfacesRaw from "./lessons/oop/interfaces-and-abstract-contracts.md?raw"

import genericsRaw from "./lessons/advanced-typescript/generics.md?raw"
import unionsRaw from "./lessons/advanced-typescript/unions-and-narrowing.md?raw"
import asyncAwaitRaw from "./lessons/advanced-typescript/async-await.md?raw"
import modulesImportsRaw from "./lessons/advanced-typescript/modules-and-imports.md?raw"
import errorsUtilitiesRaw from "./lessons/advanced-typescript/error-handling-and-utility-types.md?raw"

import testingBasicsRaw from "./lessons/testing/testing-basics.md?raw"
import mockingRaw from "./lessons/testing/mocking-dependencies.md?raw"
import cleanCodeRaw from "./lessons/testing/clean-code.md?raw"
import debuggingRaw from "./lessons/testing/debugging-backend-services.md?raw"

import dependencyInjectionRaw from "./lessons/nestjs-framework/dependency-injection.md?raw"
import nestConfigurationRaw from "./lessons/nestjs-framework/configuration.md?raw"
import nestProjectAnatomyRaw from "./lessons/nestjs-framework/project-anatomy.md?raw"
import nestValidationPipesRaw from "./lessons/nestjs-framework/validation-and-pipes.md?raw"
import nestMvcRaw from "./lessons/nestjs-framework/mvc-and-request-flow.md?raw"
import layeredArchitectureRaw from "./lessons/nestjs-framework/layered-architecture-and-dtos.md?raw"
import nestModulesProvidersRaw from "./lessons/nestjs-framework/nest-modules-and-providers.md?raw"
import nestControllersRaw from "./lessons/nestjs-framework/controllers-and-routing.md?raw"

import nestQuickstartRaw from "./lessons/nestjs-apps/nestjs-quickstart.md?raw"
import buildingRestApisRaw from "./lessons/nestjs-apps/building-rest-apis.md?raw"
import validationErrorsRaw from "./lessons/nestjs-apps/validation-and-error-handling.md?raw"
import jwtAuthenticationRaw from "./lessons/nestjs-apps/jwt-authentication.md?raw"
import databaseIntegrationRaw from "./lessons/nestjs-apps/database-integration.md?raw"
import testingNestRaw from "./lessons/nestjs-apps/testing-nest-applications.md?raw"
import loggingObservabilityRaw from "./lessons/nestjs-apps/logging-and-observability.md?raw"
import productionReadinessRaw from "./lessons/nestjs-apps/production-readiness.md?raw"

import sqlFundamentalsRaw from "./lessons/backend-engineering/sql-fundamentals.md?raw"
import dataPatternsRaw from "./lessons/backend-engineering/data-patterns.md?raw"
import concurrencyRaw from "./lessons/backend-engineering/concurrency-and-async-work.md?raw"
import cachingRaw from "./lessons/backend-engineering/caching-strategies.md?raw"
import queuesRaw from "./lessons/backend-engineering/message-queues-and-pubsub.md?raw"
import eventDrivenRaw from "./lessons/backend-engineering/event-driven-architecture.md?raw"
import rateLimitingRaw from "./lessons/backend-engineering/rate-limiting-and-idempotency.md?raw"
import resilienceRaw from "./lessons/backend-engineering/resilience-and-observability.md?raw"

import capstoneProjectSetupRaw from "./lessons/capstone/project-setup.md?raw"
import advancedLedgerRaw from "./lessons/advanced-ledger/ledger-coming-soon.md?raw"

export const modules: Module[] = [
  {
    id: "typescript-platform",
    title: "TypeScript Platform & Setup",
    description:
      "Understand how TypeScript works, set up the environment, and compile your first backend program.",
    icon: "cpu",
    lessons: [
      parseLesson(howTypeScriptWorksRaw),
      parseLesson(developmentEnvironmentRaw),
      parseLesson(yourFirstProgramRaw),
      parseLesson(tsconfigBuildToolsRaw),
    ],
  },
  {
    id: "typescript-basics",
    title: "TypeScript Basics",
    description:
      "Build fluency with values, control flow, loops, and the data structures you use in backend services every day.",
    icon: "code-2",
    lessons: [
      parseLesson(variablesRaw),
      parseLesson(operatorsRaw),
      parseLesson(controlFlowRaw),
      parseLesson(loopsRaw),
      parseLesson(arraysObjectsRaw),
    ],
  },
  {
    id: "oop",
    title: "OOP in TypeScript",
    description:
      "Model fintech and banking backend systems with classes, encapsulation, inheritance, polymorphism, and interfaces.",
    icon: "boxes",
    lessons: [
      parseLesson(classesObjectsRaw),
      parseLesson(encapsulationRaw),
      parseLesson(inheritanceRaw),
      parseLesson(polymorphismRaw),
      parseLesson(interfacesRaw),
    ],
  },
  {
    id: "advanced-typescript",
    title: "Advanced TypeScript",
    description:
      "Level up with generics, unions, narrowing, async flows, modules, and safer type-driven design.",
    icon: "rocket",
    lessons: [
      parseLesson(genericsRaw),
      parseLesson(unionsRaw),
      parseLesson(asyncAwaitRaw),
      parseLesson(modulesImportsRaw),
      parseLesson(errorsUtilitiesRaw),
    ],
  },
  {
    id: "testing",
    title: "Testing & Best Practices",
    description:
      "Write reliable backend code with focused tests, clean structure, smart mocking, and disciplined debugging.",
    icon: "test-tube",
    lessons: [
      parseLesson(testingBasicsRaw),
      parseLesson(mockingRaw),
      parseLesson(cleanCodeRaw),
      parseLesson(debuggingRaw),
    ],
  },
  {
    id: "nestjs-framework",
    title: "NestJS Framework",
    description:
      "Learn the framework concepts behind NestJS, including dependency injection, configuration, modular design, and request flow.",
    icon: "leaf",
    lessons: [
      parseLesson(dependencyInjectionRaw),
      parseLesson(nestConfigurationRaw),
      parseLesson(nestProjectAnatomyRaw),
      parseLesson(nestValidationPipesRaw),
      parseLesson(nestMvcRaw),
      parseLesson(layeredArchitectureRaw),
      parseLesson(nestModulesProvidersRaw),
      parseLesson(nestControllersRaw),
    ],
  },
  {
    id: "nestjs-apps",
    title: "NestJS Applications",
    description:
      "Build practical fintech and banking APIs with NestJS on the default Express adapter.",
    icon: "zap",
    lessons: [
      parseLesson(nestQuickstartRaw),
      parseLesson(buildingRestApisRaw),
      parseLesson(validationErrorsRaw),
      parseLesson(jwtAuthenticationRaw),
      parseLesson(databaseIntegrationRaw),
      parseLesson(testingNestRaw),
      parseLesson(loggingObservabilityRaw),
      parseLesson(productionReadinessRaw),
    ],
  },
  {
    id: "backend-engineering",
    title: "Backend Engineering",
    description:
      "Cover the production patterns that support fintech and banking systems beyond the framework layer.",
    icon: "server",
    lessons: [
      parseLesson(sqlFundamentalsRaw),
      parseLesson(dataPatternsRaw),
      parseLesson(concurrencyRaw),
      parseLesson(cachingRaw),
      parseLesson(queuesRaw),
      parseLesson(eventDrivenRaw),
      parseLesson(rateLimitingRaw),
      parseLesson(resilienceRaw),
    ],
  },
  {
    id: "capstone",
    title: "Capstone: Modular Fintech API Setup",
    description:
      "A simple starter capstone that sets up a modular fintech and banking backend project structure.",
    icon: "trophy",
    lessons: [parseLesson(capstoneProjectSetupRaw)],
  },
  {
    id: "advanced-ledger",
    title: "Advanced Ledger Engine",
    description:
      "A future deep dive into user accounts, bank accounts, and double-entry ledger principles.",
    icon: "git-branch",
    lessons: [parseLesson(advancedLedgerRaw)],
  },
]
