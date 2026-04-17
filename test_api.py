from openai import OpenAI
import os

client = OpenAI(
  base_url = "https://integrate.api.nvidia.com/v1",
  api_key = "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"
)

try:
    completion = client.chat.completions.create(
      model="openai/gpt-oss-20b",
      messages=[{"role":"user","content":"hello"}],
      temperature=1,
      top_p=1,
      max_tokens=20,
      stream=True
    )

    for chunk in completion:
      if not getattr(chunk, "choices", None):
        continue
      if chunk.choices and chunk.choices[0].delta.content is not None:
        print(chunk.choices[0].delta.content, end="")
    print("\n[SUCCESS]")
except Exception as e:
    print(f"\n[ERROR]: {e}")
